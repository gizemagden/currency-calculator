import type { SVGAttributes } from 'react';

const Svg = (props: SVGAttributes<SVGElement>) => <svg data-testid="svg" {...props} />;

export default Svg;
