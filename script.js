const textbar = document.getElementsByClassName('textbox')[0];
const button = document.getElementsByClassName('button')[0];
const tasklist = document.getElementsByClassName('tasklist')[0];



function addFunction() {
    if (textbar.value === '') {
        alert(`Please type in a valid task.`);
        return;
    };

    const li = document.createElement('li');
    li.innerText = textbar.value;
    li.classList.add('list-group-item');
    tasklist.appendChild(li);
    textbar.value = '';
    const span = document.createElement('span');
    span.innerText = 'x';
    span.classList.add('exit');
    span.style.cssText = 'border: 2px solid black; border-radius: 20px; background-color: orangered; color: white; display: flex; justify-content: center; align-items: center; padding-bottom: 2px';
    li.appendChild(span);
}



const checkOrDelete = (e) => {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked')
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
    }
};


tasklist.onclick = checkOrDelete