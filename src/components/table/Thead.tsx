const Thead = ({ text }: { text: string }) => {
  return (
    <th
      scope="col"
      className="py-3.5 px-3 text-left first-of-type:pl-6 text-sm font-semibold text-gray-900 capitalize"
    >
      {text}
    </th>
  );
};

export default Thead;
