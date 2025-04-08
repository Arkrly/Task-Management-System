<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ page session="false" %>
<%
    String username = (String) request.getSession().getAttribute("username");
    if (username == null) {
        response.sendRedirect("login.jsp"); // Redirect to login if session expired
        return;
    }
%>
<html>
<head>
    <title>Home</title>
</head>
<body>
<h2>Welcome, <%= username %>!</h2>
<a href="logout.jsp">Logout</a>
</body>
</html>
