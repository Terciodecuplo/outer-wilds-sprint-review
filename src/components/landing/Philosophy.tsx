import { philosophyStatements, bridgeStatements } from '../../content/outerWilds';
import { ScrollStatements } from './ScrollStatements';

export function Philosophy() {
  return (
    <>
      <ScrollStatements statements={philosophyStatements} emphasizeLast vhPerStatement={60} />
      <ScrollStatements statements={bridgeStatements} emphasizeLast vhPerStatement={60} />
    </>
  );
}
