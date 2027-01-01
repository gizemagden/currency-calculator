import { Link } from 'react-router-dom';
import CurrencyFlag from 'react-currency-flags';
import currencies from '../constants/currencies.json';
import "../styles/pairs.scss";

const pairs = [
  ['USD', 'EUR'],
  ['GBP', 'USD'],
  ['USD', 'JPY'],
  ['EUR', 'GBP'],
  ['USD', 'CAD'],
  ['USD', 'CHF'],
] as const;

const nameOf = (code: string) => currencies.find((currency) => currency.code === code)?.name;

const PopularPairs = () => (
  <section className="pairs" aria-labelledby="pairs-title">
    <h2 id="pairs-title">Popular pairs</h2>
    <ul>
      {pairs.map(([from, to]) => (
        <li key={`${from}/${to}`}>
          <Link to={`/pair/${from}/${to}`}>
            <span className="pairs-flags" aria-hidden="true">
              <CurrencyFlag currency={from} width={36} />
              <CurrencyFlag currency={to} width={36} />
            </span>
            <span>
              <strong>{`${from} → ${to}`}</strong>
              <small>{`${nameOf(from)} to ${nameOf(to)}`}</small>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default PopularPairs;
