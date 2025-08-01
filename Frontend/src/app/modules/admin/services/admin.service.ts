import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from '../../../auth/services/storage/storage.service';

const BASIC_URL = "http://localhost:8080/"

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http:HttpClient) {  }


  getUsers():Observable<any>{
    return this.http.get(BASIC_URL + "api/admin/users",{
      headers:this.createAuthoriztionHeader()
    })
  }

  postTask(taskDto: any):Observable<any>{
    return this.http.post(BASIC_URL + "api/admin/task", taskDto,{
      headers:this.createAuthoriztionHeader()
    })
  }

  getAllTasks():Observable<any>{
    return this.http.get(BASIC_URL + "api/admin/tasks",{
      headers:this.createAuthoriztionHeader()
    })
  }

  deleteTask(id: number):Observable<any>{
    return this.http.delete(BASIC_URL + "api/admin/task/" + id,{
      headers:this.createAuthoriztionHeader()
    })
  }

  getTaskById(id: number):Observable<any>{
    return this.http.get(BASIC_URL + "api/admin/task/" + id,{
      headers:this.createAuthoriztionHeader()
    })
  }

  updateTask(id: number,taskDto: any):Observable<any>{
    return this.http.put(BASIC_URL + `api/admin/task/${id}`, taskDto,{
      headers:this.createAuthoriztionHeader()
    }
  )
}

searchTask(title : string):Observable<any>{
  return this.http.get(BASIC_URL + `api/admin/tasks/search/${title}`,{
    headers:this.createAuthoriztionHeader()
  })
}

createComment(id: number,content: string):Observable<any>{
  const params = {
    content: content
  }
  return this.http.post(BASIC_URL + "api/admin/task/comment/" + id, null,{
    params: params,
    headers:this.createAuthoriztionHeader()
  })
}

getCommentsByTask(id: number):Observable<any>{
  return this.http.get(BASIC_URL + "api/admin/comments/" + id,{
    headers:this.createAuthoriztionHeader()
  })
}

  private createAuthoriztionHeader(): HttpHeaders {
    return new HttpHeaders().set(
      'Authorization','Bearer ' + StorageService.getToken()
    )
  }

}
