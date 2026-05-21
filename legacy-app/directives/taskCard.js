/**
 * taskCard directive — isolated scope, templateUrl
 *
 * Reusable card component for displaying a task summary.
 * Demonstrates AngularJS directive patterns: isolated scope bindings,
 * link function, and angular.element DOM manipulation.
 */

app.directive('taskCard', [function () {
  return {
    restrict: 'E',
    scope: {
      task: '=',
      onSelect: '&',
      onViewDetail: '&',
      isSelected: '='
    },
    templateUrl: 'templates/taskCard.html',
    link: function (scope, element) {
      // Legacy: DOM manipulation via angular.element in link function
      // In React, this would be handled declaratively with className
      scope.$watch('task.priority', function (priority) {
        element.removeClass('priority-critical priority-high priority-medium priority-low');
        element.addClass('priority-' + priority);
      });

      // Hover effect via link function instead of CSS :hover
      element.on('mouseenter', function () {
        angular.element(this).addClass('card-hover');
      });

      element.on('mouseleave', function () {
        angular.element(this).removeClass('card-hover');
      });

      // Cleanup
      scope.$on('$destroy', function () {
        element.off('mouseenter mouseleave');
      });
    }
  };
}]);
