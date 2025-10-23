async function getdata(){
    try {
        let container = document.querySelector('.container');
        //console.log (html_template);
        let response = await fetch('data.json');
        let data = await response.json();
        console.log(data['firstname'], data['lastname'], data['age'], data['city'], data['email'], data['tecnolgies'].join(", "));
        let html_template = document.createElement('table');
        html_template.border = "1";
        html_template.width = "50%";
        html_template.cellPadding = "5";
        html_template.cellSpacing = "0";
        html_template.innerHTML = `<caption><h2>user info   rmation</h2></caption>
        <thead>
        <tr>
            <th>first name</th>
            <th>last name </th>
            <th>age</th>
            <th>city</th>
            <th>email</th>
            <th>technolgies</th>
        </tr>
        </thead>
        <tbody>
             <tr>
                <td>${data['firstname']}</td>
                <td>${data['lastname']}</td>
                <td>${data['age']}</td>
                <td>${data['city']}</td>
                <td>${data['email']}</td>
                <td>${data['tecnolgies'].join(", ")}</td>
            </tr>
        </tbody>`;
        container.appendChild(html_template);
        
    } catch (error) {
        console.log('Error:' , error);
    }
    
}
getdata();