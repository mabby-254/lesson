
var choice = prompt( "Welcome to Perimeter Calculator.\n.Please Enter your Choice.\n1. Perimeter of Rectangle.\n2. Perimeter of Triangle.\n3. Perimeter of Circle.\n4. Perimeter of Square.");
  
  
if (choice == '1') {
  var v = prompt("Enter length");
  var w = prompt("Enter width");
  var result = Number(v) + Number(w) 
  alert("the area is" + result);
}

else if (choice == '2') {
  var a = prompt("Enter side 1");
  var b = prompt("Enter side 2");
  var c = prompt("Enter side 3");
  var result = Number(a) + Number(b) + Number (c)
  alert("The perimeter is" + result );
}

else if (choice == '3') {
  var r = prompt("Enter radius");
  var result = 3.14*Number(r)+Number(r)
  alert("The perimeter is"+ result);
}

else if (choice == '4') {
  var s = prompt("Enter side");
  var result = Number(s)+Number(s)+Number(s)+Number(s)
  alert("The perimeter is"+result )
} 