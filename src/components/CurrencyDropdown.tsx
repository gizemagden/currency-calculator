import Select, { components, type ControlProps, type OptionProps } from 'react-select';
import currencies from '../constants/currencies.json';
import CurrencyFlag from 'react-currency-flags';
import "../styles/dropdown.scss";
import type { DropdownProps } from '../types/components';

type CurrencyOption = { value: string, label: string };

const currencyOptions: CurrencyOption[] = currencies.map(c => ({ value: c.code, label: `${c.code} ${c.name}` }));

const CurrencyFlagComponent = ({ code = '', extraClasses = '' }) => (
  <CurrencyFlag className={`currencyFlag ${extraClasses}`} currency={code} width={36} />
);

const Control = ({ children, ...props }: ControlProps<CurrencyOption, false>) => {
  const selected = props.getValue()[0];
  return (
    <components.Control {...props}>
      {selected && <CurrencyFlagComponent extraClasses="withMargin" code={selected.value} />}
      {children}
    </components.Control>
  );
};

const IconOption = (props: OptionProps<CurrencyOption, false>) => (
  <components.Option {...props}>
    <CurrencyFlagComponent code={props.data.value} />
    {props.data.label}
  </components.Option>
);

const CurrencyDropdown = ({ inputId, value, onChange }: DropdownProps) => (
  <Select<CurrencyOption>
    inputId={inputId}
    value={currencyOptions.find(option => option.value === value)}
    options={currencyOptions}
    onChange={(option) => { if (option) onChange(option.value); }}
    components={{ Option: IconOption, Control }}
    classNamePrefix="currency"
    placeholder="Select a currency..."
  />
);

export default CurrencyDropdown;
