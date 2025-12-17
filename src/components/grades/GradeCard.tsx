import { Link } from "react-router-dom";
import type { ConcreteGrade } from "../../types/grade.ts";

interface GradeCardProps {
  grade: ConcreteGrade;
  index: number;
  onAdd?: () => void;
}

const PLACEHOLDER_SRC = "/grade-placeholder.svg";

function GradeCard({ grade, index, onAdd }: GradeCardProps) {
  const image = grade.imageUrl ?? PLACEHOLDER_SRC;
  const cardClass = `list-card--${index + 1}`;

  return (
    <div className={cardClass} data-grade-id={grade.id}>
      <div className="list-card-bg"></div>
      <div
        className="list-card-image"
        style={{ backgroundImage: `url('${image}')` }}
      ></div>
      <div className="list-card-text">
        <strong>{grade.name}</strong>
        <br />
        Прочность: {grade.compressiveStrengthMpa} МПа
        <br />
        {grade.pricePerCubicMeter && `${grade.pricePerCubicMeter} ₽/м³`}
      </div>
      <div className="list-card-actions">
        <Link to={`/grades/${grade.id}`} className="list-card-btn">
          Подробнее
        </Link>
      </div>
    </div>
  );
}

export default GradeCard;
