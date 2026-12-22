import { useCallback, useEffect, useRef, useState } from 'react';
import {
  prepareInquiryEmail,
  validateInquiryForm,
} from '../services/inquiryService';
import type { DivisionOption, InquiryFormData, PreparedInquiry } from '../types';
import { copyTextToClipboard } from '../utils/clipboard';

const INITIAL_FORM_DATA: InquiryFormData = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  division: 'Material Supply (NDI-YY-MAT)',
  materialSummary: '',
  notes: '',
};

export function useInquiryForm() {
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM_DATA);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [preparedInquiry, setPreparedInquiry] =
    useState<PreparedInquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const updateField = useCallback(
    <K extends keyof InquiryFormData>(field: K, value: InquiryFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const prefillMaterialOrder = useCallback(
    (summaryText: string, division: DivisionOption = 'Material Supply (NDI-YY-MAT)') => {
      setFormData((prev) => ({
        ...prev,
        materialSummary: summaryText,
        division,
      }));
    },
    []
  );

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setErrorMessage(null);

      const validationError = validateInquiryForm(formData);
      if (validationError) {
        setErrorMessage(validationError);
        return;
      }

      const inquiry = prepareInquiryEmail(formData);
      setPreparedInquiry(inquiry);
      window.location.href = inquiry.mailtoUrl;
    },
    [formData]
  );

  const handleCopyInquiry = useCallback(async () => {
    if (!preparedInquiry) return;
    await copyTextToClipboard(preparedInquiry.formattedText);
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [preparedInquiry]);

  return {
    formData,
    errorMessage,
    preparedInquiry,
    copied,
    updateField,
    prefillMaterialOrder,
    handleSubmit,
    handleCopyInquiry,
  };
}
