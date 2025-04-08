import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-view-task-details',
  templateUrl: './view-task-details.component.html',
  styleUrl: './view-task-details.component.scss'
})
export class ViewTaskDetailsComponent {

taskId: number;
  taskData: any;
  comments: any;
  commentForm!: FormGroup;

  constructor(
    private service: EmployeeService,
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private snackbar: MatSnackBar
  ) {
    // Fetch the task ID from the route parameters
    this.taskId = this.activatedRoute.snapshot.params['id'];
  }

  ngOnInit() {
    // Fetch task details on component initialization
    this.getTaskById();
    this.getComments();
    this.commentForm = this.fb.group({
      content: [null, Validators.required]
    })
  }

  getTaskById() {
    this.service.getTaskById(this.taskId).subscribe(
      (res: any) => {
        // Assign the response to taskData
        this.taskData = res;
      },
      (error) => {
        console.error('Error fetching task details:', error);
      }
    );
  }

  getComments() {
    this.service.getCommentsByTask(this.taskId).subscribe(
      (res: any) => {
        // Assign the response to taskData
        this.comments = res;
      },
      (error) => {
        console.error('Error fetching task details:', error);
      }
    );
  }

  publishComment() {
    this.service.createComment(this.taskId, this.commentForm.get("content")?.value).subscribe((res) => {
      if(res.id!= null) {
        this.snackbar.open("Comment Created Successfully", "close", {duration:5000})
      }
      else {
        this.snackbar.open("Comment Creation Failed", "close", {duration:5000})
      }
    })
  }
}
