import { Link } from "react-router-dom";

interface HeaderRowProps {
  title?: string;
}

const DEFAULT_TITLE = "Рассчёт прочности бетонной балки на изгиб";
const BASE_URL = import.meta.env.BASE_URL ?? "/";

function HeaderRow({ title = DEFAULT_TITLE }: HeaderRowProps) {
  return (
    <div className="list-header-row">
      <Link to="/" className="list-logo-link" aria-label="Перейти на главную">
        <div
          className="list-logo"
          style={{
            backgroundImage: `url('${BASE_URL}logo.png')`,
          }}
        />
      </Link>
      <div className="list-title">{title}</div>
    </div>
  );
}

export default HeaderRow;

