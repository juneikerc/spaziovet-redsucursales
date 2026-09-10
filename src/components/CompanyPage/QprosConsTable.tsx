import { component$ } from "@builder.io/qwik";

interface Props {
  pros: any[];
  cons: any[];
}

export default component$<Props>(({ pros, cons }) => {
  const arrTbodyLenght =
    pros.length > cons.length
      ? Array.from({ length: pros.length })
      : Array.from({ length: cons.length });

  return (
    <table>
      <thead>
        <tr>
          <th>Puntos Buenos (Pros)</th>
          <th>Quejas (Cons)</th>
        </tr>
      </thead>
      <tbody>
        {arrTbodyLenght.map((_, i) => (
          <tr>
            <td>{pros[i]}</td>
            <td>{cons[i]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
});
