import nexusMark from './nexus-mark.png';
import nexusLogo from './nexus-logo.png';
import bannerImg from './banner.jpg';
import surveyImg from './survey.jpg';
import mSandImg from './m-sand.jpg';
import foundationImg from './foundation.jpg';
import aggregate20mmVsiImg from './20mm-vsi.jpg';
import aggregate6mmImg from './6mm.jpg';
import dustImg from './dust.jpg';
import airWashImg from './air-wash.jpg';
import pSandImg from './p-sand.jpg';

export const ASSETS = {
  nexusMark,
  nexusLogo,
  banner: bannerImg,
  survey: surveyImg,
  foundation: foundationImg,
  materials: {
    '20 MM VSI': aggregate20mmVsiImg,
    '6 MM': aggregate6mmImg,
    Dust: dustImg,
    'Air Wash': airWashImg,
    'M-Sand': mSandImg,
    'P-Sand': pSandImg,
  },
} as const;
