const url = 'https://jsonplaceholder.typicode.com/';

const inputUserId = document.getElementById('user-id');
const btnBuscarUser = document.getElementById('buscar-user')
const spanUserName = document.getElementById('user-name')

const inputPostId = document.getElementById('post-id');
const btnBuscarPost = document.getElementById('buscar-post')
const spanPostTitle = document.getElementById('title')
const spanPostBody = document.getElementById('body')

const listaUsers = document.getElementById('user-name')

async function obtenerUsuario(id){
  try {
    const url = API_URL + 'users/' + id;
    const respuesta = await fetch(url);

    // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`404: El usuario con ID ${id} no existe`);
      }
      if (respuesta.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
    }

    // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
    const usuario = await respuesta.json();
    console.log("Usuario recuperado:", usuario.name);
    return usuario

  } catch (error) {
    // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
    console.error("Fallo al obtener el usuario:", error.message);
    return {name: "Error al cargar el usuario: " + error.message}
  }
}



async function getPost(id) {
  try {
    const url = API_URL + 'posts/' + id;
    const respuesta = await fetch(url);

    // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`404: El post con ID ${id} no existe`);
      }
      if (respuesta.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
    }

    // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
    const post = await respuesta.json();
    console.log("Post recuperado:", post.title);
    return post

  } catch (error) {
    // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
    console.error("Fallo al obtener el articulo:", error.message);
    return {name: "Error al cargar el articulo: " + error.message}
  }  
}



async function obtenerAllUsuarios() {
  try {
    const url = API_URL + 'users';
    const respuesta = await fetch(url);

    // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`404: El usuario con ID ${id} no existe`);
      }
      if (respuesta.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
    }

    // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
    const usuarios = await respuesta.json();
    return usuarios

  } catch (error) {
    // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
    console.error("Fallo al obtener el usuario:", error.message);
    return {name: "Error al cargar el usuario: " + error.message}
  }  
}


//si algo dentro de las funciones y tal o se referencia a otra funcion asincrona, tambien hay que ponerlo en lo demas y
//si llama a otra funcion asincrona, se pone await para que espere por esa primero antes de seguir

btnBuscarUser.addEventListener('click', async() => {
  const idUser = inputUserId.value
  spanUserName.textContent = "Cargando usuario.."
  const user = await obtenerUsuario(idUser)
  spanUserName.textContent = user.name
})


//sacar body y titulo
btnBuscarPost.addEventListener('click', async() => {
  const idPost = inputPostId.value
  spanPostTitle.textContent = "Cargando titulo.."
  spanPostBody.textContent = "Cargando cuerpo.."
  const post = await getPost(idPost)
  spanPostTitle.textContent = post.title
  spanPostBody.textContent = post.body
})


//hacer listado de nombres usuario

const liUsers = document.getElementById('user-list')
//asi se declara una variable vacia
let users

async function loadUsers(){
  users = await obtenerAllUsuarios()
  users.array.forEach(user => {
    const li = document.createElement('li')
    li.textContent = user.name
    li.dataset.id = user.id //(para sacar la id del usuario)
    liUsers.appendChild(li)
  });
}


//clickear sobre un usuario para ver info


//obtener todos los posts un usuario
async function getUserPosts(idUser) {
    try {
    const url = API_URL + 'users/' + idUser + "/posts";
    const respuesta = await fetch(url);

    // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`404: El post con ID ${id} no existe`);
      }
      if (respuesta.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
    }

    // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
    const userPosts = await respuesta.json();
    return userPosts

  } catch (error) {
    // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
    console.error("Fallo al obtener los articulos:", error.message);
    return {name: "Error al cargar los articulos: " + error.message}
  }  
}


const listPosts = document.getElementById('post-list')

//crear los <> dentro del div y rellenarlos pero sin mandar todos los posts, solo uno
//en optras palabras, crea el post con sus respectivos secciones
function renderPost(post) {
  const h2 = document.createElement('h2')
  const article = document.createElement('article')
  const p = document.createElement('p')


  //crear elementos
  h2.textContent = post.title
  p.textContent = post.body
  article.append(h2, p)
  return article
}

//y ahora si leer los posts y añadirlos al hrtmkl
function showPosts(posts){
  listPosts.innerHTML = ""
  posts.forEach(post => {
    listPosts.appendChild(renderPost(post))
  })
}

//hacer click en la lista, salten los posts
listaUsers.addEventListener('click', async (evento) => {
  //para que si pinchamos fuera obtener el identi 
  if(evento.target.tagName == "LI"){
    //esto es para que si va lento
    listPosts.innerHTML = "Cargando articulos..."

    console.log(evento.target, evento.target.dataset.id)
    const posts = await getUserPosts(evento.target.dataset.id)
    showPosts(posts)
  }
})

loadUsers()


//ENFASIS EN APRENDER SABER ACCEXDER A LOS DATOS