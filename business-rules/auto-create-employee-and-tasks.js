(function executeRule(current, previous) {

    // Run only when status changes to approved
    if (current.status.toString().toLowerCase() == 'approved' &&
        previous.status.toString().toLowerCase() != 'approved') {

        gs.addInfoMessage('Business Rule Triggered Successfully');

        // Create Employee Record
        var emp = new GlideRecord('x_2003364_employ_0_employee_record');
        emp.initialize();

        emp.first_name = current.first_name;
        emp.last_name = current.last_name;
        emp.email = current.email;
        emp.department = current.department;
        emp.manager = current.manager;
        emp.start_date = current.onboarding_start_date;
        emp.role = current.position;

        // Auto-generate employee ID
        emp.employee_id = 'EMP-' + new Date().getTime();

        // Link employee to onboarding request
        emp.onboarding_request = current.number;

        // Set employee status
        emp.status = 'active';

        var empID = emp.insert();
        gs.addInfoMessage('Employee Inserted: ' + empID);

        // Task Types
        var taskTypes = [
            {type: 'IT Setup', team: 'IT'},
            {type: 'HR Docs', team: 'HR'},
            {type: 'Training', team: 'Learning'}
        ];

        // Create Tasks
        for (var i = 0; i < taskTypes.length; i++) {

            var task = new GlideRecord('x_2003364_employ_0_onboarding_task');
            task.initialize();

            task.onboarding_request = current.number;
            task.task_type = taskTypes[i].type;
            task.assigned_team = taskTypes[i].team;
            task.status = 'Pending';
            task.completion_notes = 'Auto-created during onboarding approval';

            task.insert();

            gs.addInfoMessage('Task Created: ' + taskTypes[i].type);
        }

        gs.addInfoMessage('Employee Record and Onboarding Tasks created successfully.');
    }

})(current, previous);