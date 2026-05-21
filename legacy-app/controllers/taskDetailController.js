/**
 * TaskDetailController — uses controllerAs syntax ("detail")
 *
 * Single task view with edit capability. Demonstrates $routeParams,
 * two-way binding with ng-model, and form validation patterns.
 */

app.controller('TaskDetailController', ['$scope', '$routeParams', '$location', 'TaskService', 'NotificationService',
  function ($scope, $routeParams, $location, TaskService, NotificationService) {
    var detail = this;

    detail.task = null;
    detail.loading = true;
    detail.editing = false;
    detail.editForm = {};

    var taskId = parseInt($routeParams.taskId, 10);

    // Load task
    TaskService.getTaskById(taskId).then(function (task) {
      if (!task) {
        detail.error = 'Task not found';
        detail.loading = false;
        return;
      }
      detail.task = task;
      detail.loading = false;
    }, function () {
      detail.error = 'Failed to load task';
      detail.loading = false;
    });

    detail.startEditing = function () {
      // Deep copy for edit form — legacy approach, no structuredClone
      detail.editForm = JSON.parse(JSON.stringify(detail.task));
      detail.editing = true;
    };

    detail.cancelEditing = function () {
      detail.editing = false;
      detail.editForm = {};
    };

    detail.saveChanges = function () {
      if (!detail.editForm.title || !detail.editForm.title.trim()) {
        NotificationService.error('Title is required');
        return;
      }

      // Legacy: manually update the task object
      detail.task.title = detail.editForm.title;
      detail.task.description = detail.editForm.description;
      detail.task.status = detail.editForm.status;
      detail.task.priority = detail.editForm.priority;
      detail.task.assignee = detail.editForm.assignee;
      detail.task.dueDate = detail.editForm.dueDate;
      detail.task.updatedAt = new Date().toISOString();

      TaskService.updateTask(detail.task).then(function () {
        detail.editing = false;
        NotificationService.success('Task updated successfully');
      }, function () {
        NotificationService.error('Failed to save changes');
      });
    };

    detail.updateStatus = function (newStatus) {
      detail.task.status = newStatus;
      detail.task.updatedAt = new Date().toISOString();
      TaskService.updateTask(detail.task).then(function () {
        NotificationService.success('Status changed to ' + newStatus);
      });
    };

    detail.goBack = function () {
      $location.path('/tasks');
    };

    detail.getProgressPercent = function () {
      if (!detail.task || !detail.task.subtasks) return 0;
      var st = detail.task.subtasks;
      if (st.total === 0) return 0;
      return Math.round((st.completed / st.total) * 100);
    };

    detail.getDaysUntilDue = function () {
      if (!detail.task || !detail.task.dueDate) return null;
      var now = new Date();
      var due = new Date(detail.task.dueDate);
      var diff = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
      return diff;
    };

    detail.isOverdue = function () {
      var days = detail.getDaysUntilDue();
      return days !== null && days < 0 && detail.task.status !== 'done';
    };

    // Legacy: $scope.$watch to update page title — typically handled by a service or route resolve
    $scope.$watch(function () {
      return detail.task;
    }, function (task) {
      if (task) {
        document.title = task.title + ' — TaskFlow';
      }
    });
  }
]);
