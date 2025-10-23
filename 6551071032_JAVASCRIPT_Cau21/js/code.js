    $(document).ready(function() {
      // Thêm công việc mới
      $("#add-btn").click(function() {
        let taskText = $("#new-task").val().trim();
        if (taskText !== "") {
          $("#task-list").append(
            `<li>${taskText} <button class='delete-btn'>X</button></li>`
          );
          $("#new-task").val("");
        }
      });

      // Nhấn Enter để thêm nhanh
      $("#new-task").keypress(function(e) {
        if (e.which === 13) $("#add-btn").click();
      });

      // Đánh dấu hoàn thành
      $(document).on("click", "li", function(e) {
        if (!$(e.target).hasClass("delete-btn")) {
          $(this).toggleClass("completed");
        }
      });

      // Xóa công việc
      $(document).on("click", ".delete-btn", function() {
        $(this).parent().fadeOut(300, function() {
          $(this).remove();
        });
      });
    });