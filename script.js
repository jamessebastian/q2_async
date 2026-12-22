 const getUniversities = async () => {
        try {
            let response = await fetch("http://universities.hipolabs.com/search?country=india")
            console.log(response)
            let data = await response.json()
            console.log(data);


            //display total no of universities
            document.getElementById("totaluniversities").textContent = data.length;


            data.forEach((item, index) => {
                universityTable.innerHTML += `
                    <tr>
                        <th scope="row">${index}</th>
                        <td>${item.name}</td>
                        <td>${item.country}</td>
                        <td>${item["state-province"]}</td>
                        <td><a class="btn btn-primary" href="${item.web_pages[0]}" target="_blank" role="button">View Website</a></td>
                        <td>${item.web_pages[0]}</td>
                      
                    </tr>
                `
            })
        }
        catch (error) {
            console.log(error)
        }
    }
    getUniversities()










        const getUniversitiesCountry = async () => {
        try {
            let country = document.getElementById("country").value;
            let response = await fetch(`http://universities.hipolabs.com/search?country=${country}`)
            console.log(response)
            let data = await response.json()
            console.log(data);


            //display total no of universities
            document.getElementById("totaluniversities").textContent = data.length;


            data.forEach((item, index) => {
                universityTable.innerHTML += `
                    <tr>
                        <th scope="row">${index}</th>
                        <td>${item.name}</td>
                        <td>${item.country}</td>
                        <td>${item["state-province"]}</td>
                        <td><a class="btn btn-primary" href="${item.web_pages[0]}" target="_blank" role="button">View Website</a></td>
                        <td>${item.web_pages[0]}</td>
                      
                    </tr>
                `
            })
        }
        catch (error) {
            console.log(error)
        }
    }
  
