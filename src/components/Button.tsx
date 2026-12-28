import "../styles/button.scss";

import type { ButtonType } from '../types/components';

const Button = ({ extraClasses, children, ref, ...props }: ButtonType) => (
  <button ref={ref} className={`button ${extraClasses}`} {...props}>{children}</button>
);

export default Button;
