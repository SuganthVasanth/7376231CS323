const notifications = [
  {
    id: 1,
    title: "New Message",
    type: "message",
    priority: true,
    read: false
  },
  {
    id: 2,
    title: "System Update",
    type: "system",
    priority: false,
    read: true
  },
  {
    id: 3,
    title: "Payment Alert",
    type: "payment",
    priority: true,
    read: false
  }
];

const getAllNotifications = (req, res) => {
  res.json(notifications);
};

const getPriorityNotifications = (req, res) => {
  const priorityNotifications = notifications.filter(
    (n) => n.priority === true
  );

  res.json(priorityNotifications);
};

module.exports = {
  getAllNotifications,
  getPriorityNotifications
};  