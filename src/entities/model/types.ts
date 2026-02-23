export interface IAlbum {
  userId: number;
  id: number;
  title: string;
}

export interface IComment {
  id: number;
  body: string;
  email: string;
}

export interface IPhotos {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export interface ITodos {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface IPost {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}
