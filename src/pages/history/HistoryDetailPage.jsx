import { useParams } from 'react-router-dom'
import AssessmentResultPage from '../assessment/AssessmentResultPage'
export default function HistoryDetailPage() {
  const { id } = useParams()
  return <AssessmentResultPage recordId={id} />
}
