import "../styles/button.scss";

import type { ButtonProps } from '../types/components';

const Button = ({ extraClasses, children, ref, ...props }: ButtonProps) => (
  <button ref={ref} className={`button ${extraClasses}`} {...props}>{children}</button>
);

export default Button;
