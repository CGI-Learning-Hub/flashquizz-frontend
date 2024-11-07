type UserData = {
  id: string;
  firstName: string;
  lastName: string;
  mail: string;
  profiles: null;
  structures: string;
  classes: {
    classId: string;
    name: string;
    schoolId: string;
  }[];
};

export type UsersData = UserData[];

