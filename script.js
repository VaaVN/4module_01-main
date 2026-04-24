document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();

  // с этим обьектом вы будете работать
  const groupsData = {
    curator: "Глазунова",
    groups: [
      {
        id: "britsp251",
        title: "БРИЦП251",
        students: [
          { name: "Абеленцев Марк" },
          { name: "Бородин Александр" },
          { name: "Казазян Арина" },
          { name: "Карпив Полина" },
          { name: "Куренков Всеволод" },
          { name: "Ли Вадим" },
          { name: "Морунов Пётр" },
          { name: "Мосоровчук Анна" },
          { name: "Нечаев Валерий" },
          { name: "Николенко Софья" },
          { name: "Новикова Полина" },
          { name: "Олейник София" },
          { name: "Саблина Мария" },
          { name: "Смирнов Илья" },
          { name: "Смирнов Макар" },
          { name: "Тищенко Глафира" },
          { name: "Эверглен Мелани" },
        ],
      },
      {
        id: "britsp252",
        title: "БРИЦП252",
        students: [
          { name: "Белов Александр" },
          { name: "Борисова Виктория" },
          { name: "Бухарина Василиса" },
          { name: "Дегай Всеволод" },
          { name: "Исаев Артём" },
          { name: "Камнев Иван" },
          { name: "Колодяжный Степан" },
          { name: "Курпаяниди Эллина" },
          { name: "Куфаев Владислав" },
          { name: "Ломсадзе Олег" },
          { name: "Никифорова Елизавета" },
          { name: "Носкова Анастасия" },
          { name: "Пилипенко Дмитрий" },
          { name: "Салмин Пётр" },
          { name: "Степанова Софья" },
          { name: "Сукоркин Мирон" },
          { name: "Шамров Данил" },
          { name: "Этука Александр" },
        ],
      },
    ],
  };
  Task35();
  Task36();
  Task37();
  Task38();
  Task39();
  Task40();
  Task41();
  function Task35() {
    let button = document.querySelector("[data-js='t35-show']");
    let list = document.querySelector("[data-js='t35-list']");
    button.addEventListener("pointerdown", () => {
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[i].title;
        list.appendChild(element);
      }
    });
  }
  function Task36() {
    let button251 = document.querySelector("[data-group-id='britsp251']");
    let button252 = document.querySelector("[data-group-id='britsp252']");
    let list = document.querySelector("[data-js='t36-list']");
    button251.addEventListener("pointerdown", () => {
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[0].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[0].students[i].name;
        list.appendChild(element);
      }
    });
    button252.addEventListener("pointerdown", () => {
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[1].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[1].students[i].name;
        list.appendChild(element);
      }
    });
  }
  function Task37() {
    let button251 = document.querySelector("[data-group-id='britsp251-2']");
    let button252 = document.querySelector("[data-group-id='britsp252-2']");
    let out = document.querySelector("[data-js='t37-out']");
    button251.addEventListener("pointerdown", () => {
      out.textContent = `Студентов: ${groupsData.groups[0].students.length}`;
    });
    button252.addEventListener("pointerdown", () => {
      out.textContent = `Студентов: ${groupsData.groups[1].students.length}`;
    });
  }
  function Task38() {
    let button251 = document.querySelector("[data-group-id='britsp251-3']");
    let button252 = document.querySelector("[data-group-id='britsp252-3']");
    let button = document.querySelector("[data-js='t38-pick']");
    let outGroup = document.querySelector("[data-js='t38-current']");
    let outStudent = document.querySelector("[data-js='t38-out']");
    let curGroup;
    button251.addEventListener("pointerdown", () => {
      outGroup.textContent = `Текущая группа: ${groupsData.groups[0].title}`;
      curGroup = groupsData.groups[0];
    });
    button252.addEventListener("pointerdown", () => {
      outGroup.textContent = `Текущая группа: ${groupsData.groups[1].title}`;
      curGroup = groupsData.groups[1];
    });
    button.addEventListener("pointerdown", () => {
      let studentId = Math.floor(Math.random() * curGroup.students.length);
      outStudent.textContent = `Студент: ${curGroup.students[studentId].name}`;
    });
  }
  function Task39() {
    let button251 = document.querySelector("[data-group-id='britsp251-4']");
    let button252 = document.querySelector("[data-group-id='britsp252-4']");
    let list = document.querySelector("[data-js='t39-list']");
    let title = document.querySelector("[data-js='t39-title']");
    let curator = document.querySelector("[data-js='t39-curator']");
    button251.addEventListener("pointerdown", () => {
      title.textContent = groupsData.groups[0].title;
      curator.textContent = `Куратор: ${groupsData.curator}`;
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[0].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[0].students[i].name;
        list.appendChild(element);
      }
    });
    button252.addEventListener("pointerdown", () => {
      title.textContent = groupsData.groups[1].title;
      curator.textContent = `Куратор: ${groupsData.curator}`;
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[1].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[1].students[i].name;
        list.appendChild(element);
      }
    });
  }
  function Task40() {
    let button251 = document.querySelector("[data-group-id='britsp251-5']");
    let button252 = document.querySelector("[data-group-id='britsp252-5']");
    let list = document.querySelector("[data-js='t40-list']");
    let count = document.querySelector("[data-js='t40-count']");
    button251.addEventListener("pointerdown", () => {
      button251.classList.add("is-active");
      button252.classList.remove("is-active");
      count.textContent = `Студентов: ${groupsData.groups[0].students.length}`;
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[0].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[0].students[i].name;
        list.appendChild(element);
      }
    });
    button252.addEventListener("pointerdown", () => {
      button252.classList.add("is-active");
      button251.classList.remove("is-active");
      count.textContent = `Студентов: ${groupsData.groups[1].students.length}`;
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[1].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[1].students[i].name;
        list.appendChild(element);
      }
    });
  }
  function Task41() {
    let button251 = document.querySelector("[data-group-id='britsp251-6']");
    let button252 = document.querySelector("[data-group-id='britsp252-6']");
    let button = document.querySelector("[data-js='t41-random']");
    let list = document.querySelector("[data-js='t41-list']");
    let count = document.querySelector("[data-js='t41-count']");
    let outGroup = document.querySelector("[data-js='t41-title']");
    let outStudent = document.querySelector("[data-js='t41-random-out']");
    let curator = document.querySelector("[data-js='t41-curator']");
    let curGroup;
    button251.addEventListener("pointerdown", () => {
      outGroup.textContent = `${groupsData.groups[0].title}`;
      curGroup = groupsData.groups[0];
      curator.textContent = `Куратор: ${groupsData.curator}`;
      button251.classList.add("is-active");
      button252.classList.remove("is-active");
      count.textContent = `Студентов: ${groupsData.groups[0].students.length}`;
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[0].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[0].students[i].name;
        list.appendChild(element);
      }
    });
    button252.addEventListener("pointerdown", () => {
      outGroup.textContent = `${groupsData.groups[1].title}`;
      curGroup = groupsData.groups[1];
      curator.textContent = `Куратор: ${groupsData.curator}`;
      button252.classList.add("is-active");
      button251.classList.remove("is-active");
      count.textContent = `Студентов: ${groupsData.groups[1].students.length}`;
      list.innerHTML = "";
      for (let i = 0; i < groupsData.groups[1].students.length; i++) {
        const element = document.createElement("li");
        element.textContent = groupsData.groups[1].students[i].name;
        list.appendChild(element);
      }
    });
    button.addEventListener("pointerdown", () => {
      let studentId = Math.floor(Math.random() * curGroup.students.length);
      outStudent.textContent = `Студент: ${curGroup.students[studentId].name}`;
    });
  }
});
