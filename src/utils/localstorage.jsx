 const employees =[
          {
            "id": 1,
            "email": "employee1@example.com",
            "password": "123",
            "tasks": [
              {
                "taskTitle": "Prepare Monthly Report",
                "taskDescription": "Collect data and prepare the monthly sales report.",
                "taskDate": "2025-09-18",
                "taskCategory": "Reporting",
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false
              },
              {
                "taskTitle": "Team Meeting",
                "taskDescription": "Attend the weekly team sync meeting.",
                "taskDate": "2025-09-19",
                "taskCategory": "Meeting",
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false
              },
              {
                "taskTitle": "Update Client Data",
                "taskDescription": "Update contact details for all clients in CRM.",
                "taskDate": "2025-09-20",
                "taskCategory": "Data Entry",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false
              }
            ]
          },
          {
            "id": 2,
            "email": "employee2@example.com",
            "password": "123",
            "tasks": [
              {
                "taskTitle": "Fix Website Bug",
                "taskDescription": "Resolve the login page redirect issue.",
                "taskDate": "2025-09-18",
                "taskCategory": "Development",
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false
              },
              {
                "taskTitle": "Deploy New Build",
                "taskDescription": "Push the latest code changes to production.",
                "taskDate": "2025-09-19",
                "taskCategory": "Deployment",
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false
              },
              {
                "taskTitle": "Code Review",
                "taskDescription": "Review PR #42 for bug fixes and improvements.",
                "taskDate": "2025-09-20",
                "taskCategory": "Code Review",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false
              },
              {
                "taskTitle": "Write Unit Tests",
                "taskDescription": "Increase test coverage to 80% for authentication module.",
                "taskDate": "2025-09-21",
                "taskCategory": "Testing",
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true
              }
            ]
          },
          {
            "id": 3,
            "email": "employee3@example.com",
            "password": "123",
            "tasks": [
              {
                "taskTitle": "Client Follow-Up",
                "taskDescription": "Call pending clients for feedback.",
                "taskDate": "2025-09-18",
                "taskCategory": "Client Relations",
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false
              },
              {
                "taskTitle": "Prepare Presentation",
                "taskDescription": "Create slides for quarterly review meeting.",
                "taskDate": "2025-09-19",
                "taskCategory": "Presentation",
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true
              },
              {
                "taskTitle": "Database Cleanup",
                "taskDescription": "Remove duplicate records from customer database.",
                "taskDate": "2025-09-20",
                "taskCategory": "Database",
                "active": true,
                "newTask": false,
                "completed": true,
                "failed": false
              }
            ]
          },
          {
            "id": 4,
            "email": "employee4@example.com",
            "password": "123",
            "tasks": [
              {
                "taskTitle": "Update Documentation",
                "taskDescription": "Update API documentation with latest endpoints.",
                "taskDate": "2025-09-18",
                "taskCategory": "Documentation",
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false
              },
              {
                "taskTitle": "Bug Triage",
                "taskDescription": "Categorize and assign open bugs from Jira backlog.",
                "taskDate": "2025-09-19",
                "taskCategory": "Bug Management",
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false
              },
              {
                "taskTitle": "Sprint Planning",
                "taskDescription": "Participate in sprint planning session.",
                "taskDate": "2025-09-20",
                "taskCategory": "Scrum",
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false
              },
              {
                "taskTitle": "Fix Unit Test Failures",
                "taskDescription": "Resolve failing tests in CI pipeline.",
                "taskDate": "2025-09-21",
                "taskCategory": "Testing",
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true
              }
            ]
          },
          {
            "id": 5,
            "email": "employee5@example.com",
            "password": "123",
            "tasks": [
              {
                "taskTitle": "Prepare Expense Sheet",
                "taskDescription": "Update expense sheet for September.",
                "taskDate": "2025-09-18",
                "taskCategory": "Finance",
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false
              },
              {
                "taskTitle": "Vendor Payment",
                "taskDescription": "Clear pending invoices for vendors.",
                "taskDate": "2025-09-19",
                "taskCategory": "Finance",
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false
              },
              {
                "taskTitle": "Budget Planning",
                "taskDescription": "Prepare Q4 budget proposal.",
                "taskDate": "2025-09-20",
                "taskCategory": "Finance",
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true
              }
            ]
          }
        ]
        
    
    
    const admin = [{
      "id": 1,
      "email": "admin@example.com",
      "password": "123"
    
  }];

export   const setLocalstorage = ()=>{

    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))

  }

export  const getLocalstorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    console.log(employees,admin);

  }

