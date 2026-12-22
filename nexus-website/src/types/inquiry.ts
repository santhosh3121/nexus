export type DivisionOption =
  | 'Material Supply (NDI-YY-MAT)'
  | 'Earthworks (NDI-YY-EAR)'
  | 'Construction (NDI-YY-CON)'
  | 'Combined Project (All Divisions)';

export interface InquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  division: DivisionOption;
  materialSummary: string;
  notes: string;
}

export interface PreparedInquiry {
  subject: string;
  formattedText: string;
  mailtoUrl: string;
}
