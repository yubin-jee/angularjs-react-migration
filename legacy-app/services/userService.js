/**
 * UserService — service pattern
 *
 * Manages current user state and preferences.
 * Uses a service (not factory) to demonstrate both patterns existing
 * in the same codebase — a common legacy smell.
 */

app.service('UserService', ['$q', function ($q) {
  // Mock current user — in a real app this would come from auth
  var _currentUser = {
    id: 1,
    name: 'Alex Thompson',
    email: 'alex.thompson@acme-corp.com',
    role: 'Engineering Manager',
    avatar: null,
    team: 'Platform Engineering'
  };

  this.getCurrentUser = function () {
    return $q.when(angular.copy(_currentUser));
  };

  this.updateProfile = function (updates) {
    angular.extend(_currentUser, updates);
    return $q.when(angular.copy(_currentUser));
  };

  this.getTeamMembers = function () {
    var members = [
      { id: 2, name: 'Sarah Chen', role: 'Senior Backend Engineer', avatar: null },
      { id: 3, name: 'Marcus Rivera', role: 'Frontend Engineer', avatar: null },
      { id: 4, name: 'Priya Patel', role: 'Full Stack Engineer', avatar: null },
      { id: 5, name: 'Jordan Kim', role: 'DevOps Engineer', avatar: null }
    ];
    return $q.when(members);
  };

  this.isAuthenticated = function () {
    return _currentUser !== null;
  };
}]);
