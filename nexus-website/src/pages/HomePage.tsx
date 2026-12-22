import { useCallback, useEffect, useRef, useState } from 'react';
import { DivisionModal } from '../components/divisions/DivisionModal';
import { useInquiryForm } from '../hooks/useInquiryForm';
import { useMaterialOrder } from '../hooks/useMaterialOrder';
import { MainLayout } from '../layouts/MainLayout';
import { ContactSection } from '../sections/ContactSection';
import { DivisionsSection } from '../sections/DivisionsSection';
import { HeroSection } from '../sections/HeroSection';
import { MaterialsSection } from '../sections/MaterialsSection';
import { StandardsSection } from '../sections/StandardsSection';
import type { ModalDivisionKey } from '../types';

export function HomePage() {
  const [activeModalDivision, setActiveModalDivision] =
    useState<ModalDivisionKey | null>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);
  const focusTimerRef = useRef<number | null>(null);

  const {
    materials,
    totals,
    toggleMaterial,
    adjustQty,
    setQty,
    clearSelection,
    getOrderSummaryText,
  } = useMaterialOrder();

  const {
    formData,
    errorMessage,
    preparedInquiry,
    copied,
    updateField,
    prefillMaterialOrder,
    handleSubmit,
    handleCopyInquiry,
  } = useInquiryForm();

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const handleOpenDivisionModal = useCallback((key: ModalDivisionKey) => {
    setActiveModalDivision(key);
  }, []);

  const handleCloseDivisionModal = useCallback(() => {
    setActiveModalDivision(null);
  }, []);

  const handleSendMaterialOrder = useCallback(() => {
    const summaryText = getOrderSummaryText();
    if (!summaryText) return;

    prefillMaterialOrder(summaryText, 'Material Supply (NDI-YY-MAT)');

    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });

    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      fullNameInputRef.current?.focus();
    }, 600);
  }, [getOrderSummaryText, prefillMaterialOrder]);

  return (
    <MainLayout>
      <HeroSection />
      <DivisionsSection onOpenModal={handleOpenDivisionModal} />
      <MaterialsSection
        materials={materials}
        totals={totals}
        onToggleMaterial={toggleMaterial}
        onAdjustQty={adjustQty}
        onSetQty={setQty}
        onSendOrder={handleSendMaterialOrder}
        onClearSelection={clearSelection}
      />
      <StandardsSection />
      <ContactSection
        formData={formData}
        errorMessage={errorMessage}
        preparedInquiry={preparedInquiry}
        copied={copied}
        fullNameInputRef={fullNameInputRef}
        onFieldChange={updateField}
        onSubmit={handleSubmit}
        onCopy={handleCopyInquiry}
      />
      <DivisionModal
        divisionKey={activeModalDivision}
        onClose={handleCloseDivisionModal}
      />
    </MainLayout>
  );
}
