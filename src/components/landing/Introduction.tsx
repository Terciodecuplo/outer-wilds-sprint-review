import { introStatements } from '../../content/outerWilds';
import { ScrollStatements } from './ScrollStatements';

export function Introduction() {
  return <ScrollStatements statements={introStatements} emphasizeLast />;
}
