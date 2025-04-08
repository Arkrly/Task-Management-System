import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-view-task-details',
  templateUrl: './view-task-details.component.html',
  styleUrls: ['./view-task-details.component.scss'] // Fixed typo: styleUrl -> styleUrls
})
export class ViewTaskDetailsComponent implements OnInit {


  taskId: number;
  taskData: any;
  comments: any;
  commentForm!: FormGroup;

  constructor(
    private service: AdminService,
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
