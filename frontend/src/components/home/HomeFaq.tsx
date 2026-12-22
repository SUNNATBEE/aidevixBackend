import PageFaq from '@/components/common/PageFaq';
import { HOME_FAQ } from '@/data/homeFaq';

export default function HomeFaq() {
  return <PageFaq title="Ko'p so'raladigan savollar" url="https://aidevix.uz/" items={HOME_FAQ} />;
}
