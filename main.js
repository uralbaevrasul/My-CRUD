let box = document.getElementById("body")
let users = [
  {
    "Ism": "Eileen Keebler",
    "orni": "718104751",
    "id": "1"
  },
  {
    "Ism": "Jeanette Batz",
    "orni": "200881595",
    "id": "2"
  },
  {
    "Ism": "Opal Stiedemann",
    "orni": "005073278",
    "id": "3"
  },
  {
    "Ism": "Kenneth Huel",
    "orni": "460961307",
    "id": "4"
  },
  {
    "Ism": "Bernice Kiehn",
    "orni": "566066274",
    "id": "5"
  },
  {
    "Ism": "Don Stehr",
    "orni": "602215824",
    "id": "6"
  },
  {
    "Ism": "Perry O'Hara",
    "orni": "029103357",
    "id": "7"
  },
  {
    "Ism": "Noel Ritchie",
    "orni": "655424507",
    "id": "8"
  },
  {
    "Ism": "Cory Nader I",
    "orni": "043466999",
    "id": "9"
  },
  {
    "Ism": "Thelma Cartwright MD",
    "orni": "575442096",
    "id": "10"
  },
  {
    "Ism": "Pauline Christiansen",
    "orni": "903739575",
    "id": "11"
  },
  {
    "Ism": "Amanda Spinka",
    "orni": "164943634",
    "id": "12"
  },
  {
    "Ism": "Roosevelt Conn PhD",
    "orni": "652455171",
    "id": "13"
  },
  {
    "Ism": "Vincent Koepp Jr.",
    "orni": "848239949",
    "id": "14"
  },
  {
    "Ism": "Dominic Marks III",
    "orni": "530360948",
    "id": "15"
  },
  {
    "Ism": "Bryan Ryan PhD",
    "orni": "510988777",
    "id": "16"
  },
  {
    "Ism": "Karl Hammes",
    "orni": "957468805",
    "id": "17"
  },
  {
    "Ism": "Kate Frami",
    "orni": "882871651",
    "id": "18"
  },
  {
    "Ism": "Delores Reilly",
    "orni": "272792913",
    "id": "19"
  },
  {
    "Ism": "Dr. Lori Schuppe",
    "orni": "210700637",
    "id": "20"
  }
]
let editID = null
chiz()
function chiz(data = users) {
  box.innerHTML = ""
  data.forEach(v => {
    let tr = document.createElement("tr")
    tr.innerHTML = editID == v.id ? `
    <td>${v.id}</td>
    <td><input type="text" placeholder="Ism" id="inpism" value:${v.Ism}></td>
    <td>  <input type="number" placeholder="Yosh" id="inpyosh" value="${v.orni}"></td>
    <td><button onclick="save()" >Saqlash</button> <button onclick="cancel(${v.id})" >Bekor qilish</button></td>
    <td><button onclick="ochir(${v.id})">Delete</button></td>` : `
    <td>${v.id}</td>
    <td>${v.Ism}</td>
    <td>${v.orni}</td>
    <td><button onclick="edit(${v.id})" >Edit</button></td>
    <td><button onclick="ochir(${v.id})">Delete</button></td>`
    box.appendChild(tr)
  })

}


function ochir(id) {
  users = users.filter(v => v.id != id)
  chiz()
}

function qosh() {
  let ism = document.getElementById("ism").value
  let yosh = document.getElementById("yosh").value
  if (ism.trim() === "" || yosh === "") {
    alert("Ma'lumot kiriting")
    return
  }
  let newUsers = {
    id: users.length == 0 ? 1 : +users[users.length - 1].id + 1,
    Ism: ism,
    orni: yosh
  }
  users.push(newUsers)
  chiz()
  document.getElementById("ism").value = ""
  document.getElementById("yosh").value = ""
}
function edit(id) {
  editID = id
  chiz()

}
function cancel() {
  editID = null
  chiz()
}
function save() {
  let ism = document.getElementById("inpism")
  let yosh = document.getElementById("inpyosh")
  if (ism.value.trim() === "" || yosh.value.trim() === "") {
    alert("Ism va yoshni to‘ldiring")
    return
  }
  users = users.map(v => v.id == editID ? { ...v, Ism: ism.value, orni: yosh.value } : v)
  editID = null
  chiz()
}
document.getElementById("search").addEventListener("input", (e) => {
  let res = users.filter(user => user.Ism.toLowerCase().includes(e.target.value.toLowerCase()))
  chiz(res)
}
)
document.getElementById("sort").addEventListener("change", (e) => {
  if (e.target.value == "id") {
    users = users.sort((a, b) => a.id - b.id)
  } else if (e.target.value == "yosh") {
    users = users.sort((a, b) => a.orni - b.orni)
  }else{
    users = users.sort((a,b)=>a.Ism.toLowerCase().localeCompare(b.Ism.toLowerCase()) )
  }
  chiz(users)
}
)
