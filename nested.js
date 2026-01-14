let postal = Number(prompt('Enter your postal codes'));
if (postal == '10001') {
    console.log('United States');
    alert('Your country is United States');
} else if (postal == '30004') {
    console.log('Australia');
    alert('Your country is Australia');
} else if (postal == '400001') {
    console.log('India');
    alert('Your country is India');
} else if (postal == '10115') {
    console.log('Germany');
    alert('Your country is Germany'); 
} else if (postal == '2000') {
    console.log('South Africa'); 
    alert('Your country is South Africa');
} else {
    console.log('Invalid');
    alert('Invalid');
}