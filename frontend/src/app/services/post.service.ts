import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

export interface GeneratedPost {
  content?: string;
  imageUrl?: string;
  hashtags?: string[];
  videoUrl?: string;
}

export interface GenerationOptions {
  text: boolean;
  image: boolean;
  hashtags: boolean;
  video?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private apiUrl = 'http://localhost:5258/api/ai';

  constructor(private http: HttpClient) { }

  generatePost(topic: string, domain: string, options: GenerationOptions): Observable<GeneratedPost> {
    let userId = 1;
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try { const user = JSON.parse(userStr); userId = parseInt(user.id, 10) || 1; } catch {}
    }

    const requestBody = {
      subject: topic,
      tone: 'Professionnel', 
      includeImage: options.image,
      includeVideo: options.video,
      userId: userId,
      socialAccountId: 1 
    };

    return this.http.post<any>(`${this.apiUrl}/generate-post`, requestBody).pipe(
      map(res => {
        const mappedPost: GeneratedPost = {
          content: res.textContent,
          imageUrl: res.imageUrl,
          hashtags: res.suggestedHashtags,
          videoUrl: res.videoUrl
        };
        return mappedPost;
      }),
      catchError(error => {
        console.error('Error generating post via AI backend:', error);
        // Fallback or re-throw
        throw error;
      })
    );
  }

  savePost(topic: string, post: GeneratedPost): Observable<any> {
    let userId = 1;
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try { const user = JSON.parse(userStr); userId = parseInt(user.id, 10) || 1; } catch {}
    }

    const requestBody = {
      subject: topic,
      tone: 'Professionnel',
      textContent: post.content,
      hashtags: post.hashtags || [],
      imageUrl: post.imageUrl,
      videoUrl: post.videoUrl,
      userId: userId, 
      socialAccountId: 1
    };
    return this.http.post<any>(`${this.apiUrl}/save-post`, requestBody);
  }
}
