import InternalRadio from "./Radio";
import Group from "./Group";
import { Props as RadioProps } from "./Radio";

type CompoundedComponent = React.FC<RadioProps> & {
  Group: typeof Group;
};

const Radio = InternalRadio as CompoundedComponent;
Radio.Group = Group;

export default Radio;
