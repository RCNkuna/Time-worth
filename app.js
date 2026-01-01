document.getElementById("calculator").onsubmit = e => {
  e.preventDefault();

  const inputs = e.target.querySelectorAll("input");
  const [
    income,
    days,
    hours,
    commute,
    overtime
  ] = [...inputs].map(i => Number(i.value));

  const paid = days * hours;
  const unpaid = overtime * 4;
  const commuteTime = days * commute;

  const totalHours = paid + unpaid + commuteTime;
  const realHourly = income / totalHours;

  document.getElementById("results").innerHTML = `
    <p><strong>Real hourly value:</strong> ${realHourly.toFixed(2)}</p>
    <p><strong>Total time given per month:</strong> ${totalHours.toFixed(1)} hours</p>
    <p><strong>Unpaid + commute time:</strong> ${(unpaid + commuteTime).toFixed(1)} hours</p>
  `;

  document.getElementById("results").hidden = false;
};