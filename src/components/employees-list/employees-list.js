import EmployeesListItem from "../employees-list-item/employees-list-item";

import "./employees-list.css";

const EmployeesList = ({ data, onDelete, onToggleProp, onUpdateSalary }) => {
  const elements = data.map((item) => {
    const { id, ...itemProps } = item;
    return (
      <EmployeesListItem
        key={id}
        {...itemProps}
        id={id}
        onDelete={() => onDelete(id)}
        onToggleProp={(event) =>
          onToggleProp(id, event.currentTarget.dataset.toggle)
        }
        onUpdateSalary={onUpdateSalary}
      />
    );
  });

  return <ul className="app-list list-group">{elements}</ul>;
};

export default EmployeesList;
