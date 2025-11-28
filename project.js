let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let tbod = document.getElementById("tbod");
let deleteall = document.getElementById("deleteall");
let search = document.getElementById("search");
let mood = "create";
let i = 0;
let tmp;

//console.log(search.placeholder);
//console.log(title, price, taxes, ads, discount, total, count, category, submit);

//get total
function gettotal() {
  //console.log("done");
  if (price.value != "") {
    let result = +price.value + +ads.value + +taxes.value - +discount.value;
    total.innerHTML = result;
    total.style.backgroundColor = "green";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = "red";
  }
}

//create product
let datapr;
if (localStorage.product != null) {
  datapr = JSON.parse(localStorage.product);
} else {
  datapr = [];
}

submit.onclick = function () {
  let newpro = {
    title: title.value.toLowerCase(),
    price: price.value,
    ads: ads.value,
    taxes: taxes.value,
    discount: discount.value,
    count: count.value,
    total: total.innerHTML,
    category: category.value.toLowerCase(),
  };
  if (title.value != "" && count.value < 100) {
    if (mood === "create") {
      if (newpro.count > 1) {
        for (let i = 0; i < newpro.count; i++) {
          datapr.push(newpro);
        }
      } else {
        datapr.push(newpro);
      }
    } else {
      datapr[tmp] = newpro;
      mood = "create";
      submit.innerHTML = "create";
      count.style.display = "block";
    }
    cleardata();
  }

  localStorage.setItem("product", JSON.stringify(datapr));

  showdata();
};

// const table = document.getElementById("myTable");
// const newRow = table.insertRow(); // Inserts at the end of the table

// const cell1 = newRow.insertCell();
// const cell2 = newRow.insertCell();
// const cell3 = newRow.insertCell();
// const cell4 = newRow.insertCell();
// const cell5 = newRow.insertCell();

// cell1.innerHTML = "i";
// cell2.innerHTML = "price.value";
// cell3.innerHTML = "ads.value";
// cell4.innerHTML = "taxes.value";
// cell5.innerHTML = "discount.value";

//save local storage
//clear inputs
function cleardata() {
  title.value = "";
  price.value = "";
  ads.value = "";
  taxes.value = "";
  discount.value = "";
  count.value = "";
  total.innerHTML = "";
  category.value = "";
}

//read

function showdata() {
  gettotal();
  let table = "";

  for (let i = 0; i < datapr.length; i++) {
    table += `
              <tr>
              <td>${i + 1}</td>
              <td>${datapr[i].title}</td>
              <td>${datapr[i].price}</td>
              <td>${datapr[i].taxes}</td>
              <td>${datapr[i].ads}</td>
              <td>${datapr[i].discount}</td>
              <td>${datapr[i].total}</td>

              <td>${datapr[i].category}</td>
               <td> <button onclick="deletedata(${i})"  id="delete">delete</button></td>
               <td> <button onclick="updata(${i})" >update</button></td>

              <tr/>`;
  }
  // console.log(tbod);
  tbod.innerHTML = table;
  if (datapr.length > 0) {
    deleteall.innerHTML = `<button onclick="deletea()"  >delete all (${datapr.length})</button>
    
    
    `;
  } else {
    deleteall.innerHTML = "";
  }
}

showdata();

// delete
function deletedata(i) {
  datapr.splice(i, 1);
  localStorage.product = JSON.stringify(datapr);
  showdata();
  // console.log(i);
}
function deletea() {
  localStorage.clear();
  datapr.splice(0);
  showdata();
}
//count

//update
function updata(i) {
  //console.log(i);
  title.value = datapr[i].title;
  price.value = datapr[i].price;
  category.value = datapr[i].category;
  discount.value = datapr[i].discount;
  taxes.value = datapr[i].taxes;
  ads.value = datapr[i].ads;
  gettotal();
  count.style.display = "none";
  submit.innerHTML = "update";
  mood = "update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}
//search
let searchmood = "title";
function getsearch(id) {
  if (id == "searchtitle") {
    searchmood = "title";

    //console.log(id);
  } else {
    searchmood = "category";

    //console.log(id);
  }
  search.placeholder = "searchby" + searchmood;
  search.focus();
  search.value = "";
  showdata();
}
function searchdata(value) {
  console.log(value);
  let table = "";
  if (searchmood == "title") {
    for (let i = 0; i < datapr.length; i++) {
      if (datapr[i].title.includes(value.toLowerCase())) {
        table += `
            <tr>
              <td>${i}</td>
              <td>${datapr[i].title}</td>
              <td>${datapr[i].price}</td>
              <td>${datapr[i].taxes}</td>
              <td>${datapr[i].ads}</td>
              <td>${datapr[i].discount}</td>
              <td>${datapr[i].total}</td>

              <td>${datapr[i].category}</td>;
               <td> <button onclick="deletedata(${i})"  id="delete">delete</button></td>;
               <td> <button onclick="updata(${i})" >update</button></td>;

              <tr/>`;
      }
    }
  } else {
    for (let i = 0; i < datapr.length; i++) {
      if (datapr[i].category.includes(value.toLowerCase())) {
        table += `

              <td>${i}</td>
              <td>${datapr[i].title}</td>
              <td>${datapr[i].price}</td>
              <td>${datapr[i].taxes}</td>
              <td>${datapr[i].ads}</td>
              <td>${datapr[i].discount}</td>
              <td>${datapr[i].total}</td>

              <td>${datapr[i].category}</td>;
               <td> <button onclick="deletedata(${i})"  id="delete">delete</button></td>;
               <td> <button onclick="updata(${i})" >update</button></td>;

              <tr/>`;
      }
    }
  }
  tbod.innerHTML = table;
}

//clean data
