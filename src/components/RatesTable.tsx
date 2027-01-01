import type { CurrencyPair, DailyRate } from '../types';

const format = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 });

/** The charted rates as text, for anyone who cannot read them from the chart. */
const RatesTable = ({ from, to, rates }: CurrencyPair & { rates: DailyRate[] }) => (
  <details className="ratesTable">
    <summary>Show data table</summary>
    <table>
      <caption>{`${from} to ${to} daily rates`}</caption>
      <thead>
        <tr>
          {['Date', 'Open', 'High', 'Low', 'Close'].map((heading) => <th key={heading} scope="col">{heading}</th>)}
        </tr>
      </thead>
      <tbody>
        {rates.map(({ date, open, high, low, close }) => (
          <tr key={date}>
            <th scope="row">{date}</th>
            <td>{format.format(open)}</td>
            <td>{format.format(high)}</td>
            <td>{format.format(low)}</td>
            <td>{format.format(close)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </details>
);

export default RatesTable;
