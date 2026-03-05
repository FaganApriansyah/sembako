const url="https://script.google.com/macros/s/AKfycbxZ9h15CxkXO24u24nlO8xTCAaTjJLitIWMI7qry7dMkgMpeXV95dVaaHLJ1NeKkvpV/exec"

const harga={
beras:15000,
gula:12000,
minyak:16000,
telur:20000,
mie:3500,
tepung:10000,
garam:2000,
susu:12000,
kopi:5000,
teh:6000,
kecap:8000,
sarden:10000
}

document.querySelectorAll("input[type=number]").forEach(input=>{
input.addEventListener("input",hitung)
})

function hitung(){

let total=0

for(let item in harga){

let jumlah=document.getElementById(item).value || 0

total+=jumlah*harga[item]

}

document.getElementById("totalHarga").innerText="Rp "+total.toLocaleString()

}

function kirim(){

let data={

nama:document.getElementById("nama").value,
hp:document.getElementById("hp").value,
alamat:document.getElementById("alamat").value,

beras:document.getElementById("beras").value,
gula:document.getElementById("gula").value,
minyak:document.getElementById("minyak").value,
telur:document.getElementById("telur").value,
mie:document.getElementById("mie").value,
tepung:document.getElementById("tepung").value,
garam:document.getElementById("garam").value,
susu:document.getElementById("susu").value,
kopi:document.getElementById("kopi").value,
teh:document.getElementById("teh").value,
kecap:document.getElementById("kecap").value,
sarden:document.getElementById("sarden").value,

totalHarga:document.getElementById("totalHarga").innerText

}

fetch(url,{
method:"POST",
body:JSON.stringify(data)
})
.then(res=>res.json())
.then(res=>{
alert("Pesanan berhasil dikirim")
})
.catch(err=>{
alert("Gagal mengirim")
})

}