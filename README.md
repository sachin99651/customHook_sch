## Phase -- 1 ( Project Intialization and cleaning )
* Creating a react project using **npm create vite@latest** .
* Delete unnecessary files & code provided by the default templates, such as CSS, SVG files & the count function snippet in the App.jsx.
* Create a folder named **Hook** then in the Hook folder create a file named *usefetch.js* .

## Phase -- 2 ( In usefetch )
* import hooks like *useState* *useCallback* & *useEffect*.
* Create an arrow function named *usefetch* .
* Create three states *data*, *error* & *loading*, Set the initial value of data and error *null*  & set boolean value "true" for loading.
* Create a constant named *fetchData* and use the useCallback hook to wrap the fetching logic. 
* The two arguments of useCallback is the function itself and the url dependency (for avoid unnecessary re-creation of the function). 
* In the arrow function of useCallback, set setloading to true use the if condition to check the response status and throw an error.. then set setLoading to false in the finally block.
* Use useEffect to trigger fetchData, and include fetchData in the dependency array.
* And in the end return the values (data , error & loading).

## Phase -- 3 (Products.jsx)
* In src folder create a folder named **Component** and a file named *Products.jsx* inside it (for test the dummy API ).
* In *Products.jsx* I import the usefetch.js file.
* In *Products.jsx* create a function named Products and call the hook passing the API url to it. In the return statement, I use the conditional redering to display the loading state, error state and the list of Products .
* Install the *tailwind CSS* for styling the page. 
* Apply styling to the page, such as a header titled 'Products' and style the loadng, error & products list sections.
* Render the *Products.jsx* in App.jsx (Also import the Products.jsx there).
* Do some basic checkings like image shows properly the divs the paddings and the overall look of the page.

## Phase -- 4 (Deployment of the Project)
* Create a Github repository and upload the necessary files. Exclude node_modules, package-lock.json, eslint.config.js, the public folder,and the assets folder.
* Connect the repository to Netlify. Netlify will automatically handle the build enviroment, manage dependencies, and deploy the site. 
* And then my live project is ready.

## Link of the project

* [https://custhook.netlify.app/](https://custhook.netlify.app/)
