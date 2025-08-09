const flashData = $(".flash-data").data("flash-data");

if (flashData) {
  Swal.fire({
    title: $_SESSION["flash"]["pesan"],
    text: $_SESSION["flash"]["pesan"],
    icon: $_SESSION["flash"]["tipe"],
  });
}
