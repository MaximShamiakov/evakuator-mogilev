export default function Steps() {
  const steps = [
    {
      number: "01",
      title: "Позвоните",
      desc: "Сообщите, где находится автомобиль: адрес или ориентир на дороге.",
    },
    {
      number: "02",
      title: "Опишите ситуацию",
      desc: "Назовите модель, состояние машины и место, куда её нужно доставить.",
    },
    {
      number: "03",
      title: "Согласуйте детали",
      desc: "Уточните итоговую стоимость и ориентировочное время подачи.",
    },
    {
      number: "04",
      title: "Дождитесь эвакуатора",
      desc: "После согласования деталей дождитесь приезда на место погрузки.",
    },
  ];

  return (
    <section className="section bg-brand-gray">
      <div className="container-custom">
        <div className="section-heading">
          <h2 className="section-title">
            Один звонок, <span>чтобы начать</span>
          </h2>
          <p>Сначала уточняем детали. Затем согласуем выезд.</p>
        </div>

        <ol className="process-list">
          {steps.map((step, index) => (
            <li key={index}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}