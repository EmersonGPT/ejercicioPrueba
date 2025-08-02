let sueldo=0,aumento,nuevosueldo,acum=0,i=0;

while(sueldo!=-1){
    sueldo=Number(prompt("ingrese un sueldo"));
if((sueldo>=0) && (sueldo<1000)){
    aumento = sueldo*0.15;
    nuevosueldo= sueldo+aumento;
    acum=acum+nuevosueldo;
    i++;
    alert("el aumento es del 15% Q "+aumento+" el nuevo sueldo es Q "+nuevosueldo)

}else if(sueldo>=1000){
    aumento = sueldo*0.12;
    nuevosueldo=sueldo+aumento;
    acum=acum+nuevosueldo;
    i++;
    alert("el aumento es del 12% Q "+aumento+" el nuevo sueldo es Q "+nuevosueldo)

}else{
    if(sueldo===-1){
        alert("orale");

    }else{
    alert("revise el monto");
    }
}
}
document.getElementById("respuesta").innerHTML="la suma de los nuevis sueldos es "+acum;
document.getElementById("contador").innerHTML="Se ingresaron " +i+ " sueldos";