import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StorageService } from '../../../auth/services/storage/storage.service';
import { Observable } from 'rxjs/internal/Observable';

const BASIC_URL = "http://localhost:8080/"

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http: HttpClient) { }

  getEmployeeTasksById():Observable<any>{
      return this.http.get(BASIC_URL + "api/employee/tasks",{
        headers:this.createAuthoriztionHeader()
      })
    }

    updateStatus(id:number, status:string):Observable<any>{
      return this.http.get(BASIC_URL + `api/employee/task/${id}/${status}`,{
        headers:this.createAuthoriztionHeader()
      })
    }

      getTaskById(id: number):Observable<any>{
        return this.http.get(BASIC_URL + "api/employee/task/" + id,{
          headers:this.createAuthoriztionHeader()
        })
      }

      createComment(id: number,content: string):Observable<any>{
        const params = {
          content: content
        }
        return this.http.post(BASIC_URL + "api/employee/task/comment/" + id, null,{
          params: params,
          headers:this.createAuthoriztionHeader()
        })
      }

      getCommentsByTask(id: number):Observable<any>{
        return this.http.get(BASIC_URL + "api/employee/comments/" + id,{
          headers:this.createAuthoriztionHeader()
        })
      }


  private createAuthoriztionHeader(): HttpHeaders {
      return new HttpHeaders().set(
        'Authorization','Bearer ' + StorageService.getToken()
      )
    }
}
