exports.userDTO = (user) => {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    deviceVerified: user.deviceVerified,
    classId: user.classId
  };
};

exports.gradeDTO = (grade) => {
  return {
    id: grade._id,
    subject: grade.subject,
    score: grade.score,
    term: grade.term,
    academicYear: grade.academicYear,
    teacher: grade.teacherId?.name,
    date: grade.createdAt
  };
};

exports.transactionDTO = (transaction) => {
  return {
    id: transaction._id,
    type: transaction.type,
    amount: transaction.amount,
    balance: transaction.balance,
    status: transaction.status,
    description: transaction.description,
    date: transaction.createdAt
  };
};

exports.attendanceDTO = (attendance) => {
  return {
    id: attendance._id,
    date: attendance.date,
    status: attendance.status,
    remarks: attendance.remarks
  };
};

exports.timetableDTO = (timetable) => {
  return {
    id: timetable._id,
    subject: timetable.subject,
    teacher: timetable.teacherId?.name,
    dayOfWeek: timetable.dayOfWeek,
    startTime: timetable.startTime,
    endTime: timetable.endTime,
    room: timetable.room
  };
};
