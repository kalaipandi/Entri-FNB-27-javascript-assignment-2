let os=document.getElementById('os')

function Clear() {
    os.value = "";
}
function del()
{
    os.value=os.value.slice(0,-1)
}
function display(t1)
{
    os.value=os.value+t1

}
function calculate()
{

}
function sqrt()
{
 os.value = Math.sqrt(os.value);
}
function cube()
{
    // cube(os.value)
    os.value=os.value*os.value*os.value
}
function square()
{
    // square(os.value)
    //    os.value=os.value*os.value;
        //  os.value = os.value ** 2; autom
        //   os.value += "*";/// only start will come 
          os.value += "**2";
}
function reciprocal()
{
        // os.value = 1 / os.value;
        let num = Number(os.value);

    if (num === 0) {
        os.value = "Error";
    } else {
        os.value = 1 / num;
    }
}
function equal()
{
       os.value = eval(os.value);
    //    inbuild function eval
}
function pi()
{
       os.value += Math.PI;
       //Output 3.141592653589793 this type u want use this 

           //os.value += Math.PI.toFixed(2);     // 3.14
}
 function e()
{
       os.value += Math.PI;
       //Output 3.141592653589793 this type u want use this 
       // os.value += Math.E.toFixed(2);  // 2.72
}
function openBracket() {
    os.value += "("; // adds '(' to the input
}
function closeBracket() {
    os.value += ")"; // adds ')' to the input
}
 function sin() {
  os.value = Math.sin(os.value);
}

function tan() {
//   os.value = Math.tan(os.value);
  os.value = Math.sin(os.value * Math.PI / 180);
}

function log() {
//   os.value = Math.log10(os.value);
 os.value = Math.tan(os.value * Math.PI / 180);
}