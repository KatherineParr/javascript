const API_URL = "http://localhost:8000/"

//para acceder desde aca (//files) a local host da error porque no te deja acceder de un servidor a otro, asi que se puede
//para probar lanzar con la extencion de live server para hacer las pruebas

const ulTaskList = document.getElementById('tasks-list')
const formCreateTask = document.getElementById('formCreateTask')
const inputTilte = document.getElementById('title')
const selectPriority = document.getElementById('priority')
const ckbStartNode = document.getElementById('start-node');

async function getTasks() {
    const url = API_URL + "tasks"

    try {
        const res = await fetch(url)

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!res.ok) {
        if (res.status === 404) {
            throw new Error(`404: El usuario con ID ${id} no existe`);
        }
        if (res.status === 500) {
            throw new Error("500: Error interno en el servidor remoto");
        }
        throw new Error(`Error HTTP inesperado: ${res.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        return await res.json()

    } catch (error) {
        // Captura tanto caidas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener las tareas:", error.message);
        return {
            name: "Error al cargar las tareas: " + error.message
        }
    }
}

async function getProjects() {
    const url = API_URL + "projects"

    try {
        const res = await fetch(url)

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!res.ok) {
        if (res.status === 404) {
            throw new Error(`404: No se encuentra el recurso projects`);
        }
        if (res.status === 500) {
            throw new Error("500: Error interno en el servidor remoto");
        }
        throw new Error(`Error HTTP inesperado: ${res.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        return await res.json()

    } catch (error) {
        // Captura tanto caidas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener las tareas:", error.message);
        return {
            name: "Error al cargar los proyectos: " + error.message
        }
    }
}


async function createTask(task) {
    const url = API_URL + "task"

    //sacar opciones
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json", // Avisa al servidor de que el body es JSON
            "Accept": "application/json",       // Pide que la respuesta vuelva en JSON
        },
        body: JSON.stringify(task)
    }

    try {
        
        const res = await fetch(url, options)

        if (!res.ok) {
            throw new Error(`Error HTTP ${res.status}: ${res.statusText}`);
        }

        const newTask = await res.json()
        return newTask

    } catch (error) {
        // Captura tanto caidas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al crear la tarea:", error.message);
        return {
            name: "Error al crear la tarea: " + error.message
        }
    }
}

//crear una tarea de ejemplo
async function createExampleTask(){
    const exampleTask = {
        "title": "Configure OAuth2 JWT Authentication",
        "description": "Implement PyJWT token generation and Argon2 password hashing.",
        "priority": "medium",
        "estimated_hours": 8,
        "project_id": 1,
        "is_start_node": false,
        "is_end_node": false,
        "depends_on": [
            1,
            2
        ],
        "assignees": [
            "ana.dev",
            "carlos.sec"
        ]
    }

    const serverTask = await createTask(exampleTask)
    console.log(serverTask)
    showAllTasks()

}

function showTasks(tasks){
    tasks.forEach(t => {
        const li = document.createElement('li')
        li.textContent = t.title
        li.classList.add(t.priority)
        ulTaskList.append(li)
    });
}

async function showAllTasks(){
    const tasks = await getTasks()
    showTasks(tasks)
}

formCreateTask.addEventListener('submit', async (e) =>{
    e.preventDefault()
    const newTask = {
        "title": inputTilte.value,
        "description": "Implement PyJWT token generation and Argon2 password hashing.",
        "priority": selectPriority.value,
        "estimated_hours": 8,
        "project_id": 1,
        "is_start_node": false,
        "is_end_node": false,
        "depends_on": [],
        "assignees": []
    }
    const serverTask = await createTask(exampleTask)
    console.log(serverTask)
    showAllTasks()
})

getAllProjects()
showAllTasks()