use('mi_base_de_datos_shs');

db.usuarios.insertOne({
    nombre:"Jeffrey Alejandro",
    edad:67,
    email:"Jeffrey-Alejandro@ejemplo.com",
    isActive:true, 
    saldo: 333333333.3233,
    fechaRegistro: new Date(),
    genero:"Masculino",
    ciudad:"L.A",
    indiomas: ["Español", "Ingles"],
    numerosTelefono:["81 67 76 8789", "14 54 7676"]
});