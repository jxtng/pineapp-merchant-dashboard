import { format } from 'date-fns';
import { forwardRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { CgChevronDown } from 'react-icons/cg';
import { PrimaryButton } from '../button/button';

const PrimaryDatePicker = ({
  selected,
  setSelected,
  className,
}: {
  selected: Date;
  className?: string;
  setSelected: (x: Date) => void;
}) => {
  // eslint-disable-next-line react/display-name
  const CustomInput = forwardRef(
    ({ value, onClick }: { value?: string; onClick?: () => void }, ref) => {
      return (
        <PrimaryButton
          variant="transparent"
          padding={'px-5'}
          onClick={onClick}
          ref={ref}
          className={className}
          title="Click to View schedules for other days"
        >
          <span className="flex items-center gap-5 w-full">
            <span>
              {value === format(new Date(), 'MM/dd/yyyy') ? 'Today' : value}{' '}
            </span>
            <CgChevronDown />
          </span>
        </PrimaryButton>
      );
    }
  );
  const handleSelected = (date: Date) => {
    setSelected(date);
  };
  return (
    <DatePicker
      selected={selected}
      onChange={(date) => handleSelected(date as Date)}
      customInput={<CustomInput />}
    />
  );
};

export default PrimaryDatePicker;
