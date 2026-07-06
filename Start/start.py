# Toto je komentár. Python ho ignoruje, slúži len pre ľudí.

# 1. Vytvoríme si premenné s rôznymi typmi dát

def task_check(task):
    if task['task_state'] == "opened" and {task['priority'] == "Major" or task["priority"] == "High"}:
        print("Critical TASK")
    elif task['task_state'] == "in checking" and task['priority'] =="Minor":
        print("Deadline comming")
    elif task['task_state'] == "closed":
        print("Finished")
    elif task["task_state"] == "declined" and task["priority"]=="High":
        print("Need to be checked")
    else:
        print("Task state unknown")

TASKS =[
{
    "task_name": "TASK_01",
    "priority": "Major",
    "assignee": "test.fekete.semanikova",
    "task_id": "0001",
    "task_state": "opened",
},
{
    "task_name": "TASK_02",
    "priority": "Minor",
    "assignee": "",
    "task_id": "0002",
    "task_state": "in checking",
},
{
    "task_name": "TASK_03",
    "priority": "High",
    "assignee": "",
    "task_id": "0003",
    "task_state": "declined",
},
]

print("Tasks checks")
for one_task in TASKS:
    print(F"\n Checked task: {one_task['task_name']}(ID: {one_task['task_id']})")
    task_check(one_task)