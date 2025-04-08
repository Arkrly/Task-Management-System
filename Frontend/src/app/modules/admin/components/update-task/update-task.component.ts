import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-update-task',
  templateUrl: './update-task.component.html',
  styleUrl: './update-task.component.scss'
})
export class UpdateTaskComponent {

  id: number;
    updateTaskForm!: FormGroup;
    listOfEmployees: any = [];

    listOfPriorities: any = [
      { value: 'LOW', label: 'LOW' },
      { value: 'MEDIUM', label: 'MEDIUM' },
      { value: 'HIGH', label: 'HIGH' },
    ];
    listOfTaskStatus: any = [
      { value: 'PENDING', label: 'PENDING' },
      { value: 'INPROGRESS', label: 'INPROGRESS' },
      { value: 'COMPLETED', label: 'COMPLETED' },
      { value: 'DEFERRED', label: 'DEFERRED' },
      { value: 'CANCELLED', label: 'CANCELLED' },
    ];

  constructor(private service: AdminService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private adminService: AdminService,
    private router: Router,
    private snackbar: MatSnackBar
  ){
    this.id = this.route.snapshot.params["id"];
    this.getUsers();
    this.getTaskById();
        this.updateTaskForm = this.fb.group({
          employeeId: [null, [Validators.required]],
          title: [null, [Validators.required]],
          description: [null, [Validators.required]],
          dueDate: [null, [Validators.required]],
          priority: [null, [Validators.required]],
          taskStatus: [null, [Validators.required]],
        });
  }

  getTaskById(){
    this.service.getTaskById(this.id).subscribe((res) =>  {
      this.updateTaskForm.patchValue(res);
      console.log(res);
    })
}

getUsers() {
  this.adminService.getUsers().subscribe((res) => {
    this.listOfEmployees = res;
    console.log(res);
  });
}

updateTask() {
  // Prepare the task data to send
  const taskData = {
    ...this.updateTaskForm.value,
    priority: this.updateTaskForm.value.priority.value,
    taskStatus: this.updateTaskForm.value.taskStatus.value
  };

  console.log(taskData);
  this.adminService.updateTask(this.id,taskData).subscribe((res) => {
    if (res.id != null) {
      this.snackbar.open('Task updated successfully', 'Close', { duration: 5000 });
      this.router.navigateByUrl('/admin/dashboard');
    } else {
      this.snackbar.open('Something went wrong', 'ERROR', { duration: 5000 });
    }
  });
}


}
