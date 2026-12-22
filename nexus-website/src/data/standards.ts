import type { JobControlStep } from '../types';

export const JOB_CONTROL_STEPS: JobControlStep[] = [
  { num: '01', title: 'Enquiry', desc: 'Log customer, site, division & required date.' },
  { num: '02', title: 'Classify', desc: 'Route to EAR, MAT, CON or combined package.' },
  { num: '03', title: 'Clarify', desc: 'Confirm drawings, grade, quantity & access.' },
  { num: '04', title: 'Inspect', desc: 'Site visit or delivery point verification.' },
  { num: '05', title: 'Quote', desc: 'Written scope, rates, taxes & terms.' },
  { num: '06', title: 'Acceptance', desc: 'Signed quote / PO & advance confirmation.' },
  { num: '07', title: 'Open Job', desc: 'Unique job reference (NDI-YY-DIV-###).' },
  { num: '08', title: 'Plan', desc: 'Allocate labour, plant, suppliers & ITP.' },
  { num: '09', title: 'Execute', desc: 'Work to approved plan with daily records.' },
  { num: '10', title: 'Control Changes', desc: 'Price & approve variations before work.' },
  { num: '11', title: 'Measure & Bill', desc: 'Verify weighbridge slips / site measurements.' },
  { num: '12', title: 'Close', desc: 'Final inspection, handover & payment close.' },
];
