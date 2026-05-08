const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export const calculatePriority = (notifications) => {
  return notifications
    .map((notification) => {
      const timestamp = new Date(
        notification.Timestamp
      ).getTime();

      const score =
        weights[notification.Type] * 1000000000 +
        timestamp;

      return {
        ...notification,
        priorityScore: score
      };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore);
};