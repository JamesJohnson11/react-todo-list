function AboutPage() {
  return (
    <>
      <h1>About This Todo App</h1>
      <p>
        This application was built as part of Code the Dream's course on React.
      </p>
      <p>
        It is a simple to-do list application that allows users to create,
        manage, and track their tasks. <br />
        Users can create new to-do items, mark them as complete, and delete them
        when no longer needed. <br />
        Additionally, users can filter their to-do items by status (all, active,
        completed) and sort them by title or <br />
        date/time created. Overall, this application provides a clean and
        intuitive interface for managing to-do lists.
      </p>
      <h2>Application Features</h2>
      <ul>
        <li>Create and manage to-do items</li>
        <li>Mark items as complete</li>
        <li>Delete items</li>
        <li>Filter items by status</li>
        <li>Edit existing items</li>
        <li>List items in ascending or descending order</li>
        <li>Sort items by title or date/time created</li>
      </ul>
      <h2>Technologies Used</h2>
      <ul>
        <li>React</li>
        <li>React Router</li>
        <li>Vite</li>
      </ul>
    </>
  );
}

export default AboutPage;
