<?php
$sukses_daftar = false;
if (isset($_POST['daftar'])) {
    $email = $_POST['email'];
    $nama = $_POST['nama'];
    $username = $_POST['username'];
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    $query = mysqli_query($db, "INSERT INTO `user` (id_user,email,nama,username,password) VALUES (null,'$email','$nama','$username', '$password')");
    if ($query) {
        $sukses_daftar = true;
    } else {
        echo mysqli_error($db);
    }
}

$sukses_edit = false;
if (isset($_POST['edit'])) {
    $id = $_POST['id_user'];
    $email = $_POST['e_email'];
    $nama = $_POST['e_nama'];
    $username = $_POST['e_username'];

    $query = mysqli_query($db, "UPDATE user SET email ='$email', nama ='$nama', username='$username' WHERE id_user = '$id'");
    if ($query) {
        $sukses_edit = true;
    } else {
        echo mysqli_error($db);
    }
}


$sukses_hapus = false;
if (isset($_POST['hapus'])) {
    $h_id = $_POST['h_id_user'];
    $query = mysqli_query($db, "UPDATE user SET is_deleted='1' WHERE id_user = '$h_id'");
    if ($query) {
        $sukses_hapus = true;
    } else {
        echo mysqli_error($db);
    }
}

?>

<script src="js/bootstrap.bundle.min.js"></script>
<script>
    function edit(element) {
        var id = $(element).closest('tr').find('td').eq(1).text();
        var email = $(element).closest('tr').find('td').eq(2).text();
        var nama = $(element).closest('tr').find('td').eq(3).text();
        var username = $(element).closest('tr').find('td').eq(4).text();

        var modal = $('#modal-edit');
        modal.modal('show');
        modal.find('[name="id_user"]').val(id);
        modal.find('[name="e_email"]').val(email);
        modal.find('[name="e_nama"]').val(nama);
        modal.find('[name="e_username"]').val(username);

    }


    <?php
    if ($sukses_daftar) : ?>

        Swal.fire('Sukses', 'Data berhasil ditambahkan!', 'success');

    <?php endif; ?>

    <?php if ($sukses_edit) : ?>

        Swal.fire('Sukses', 'Data berhasil diedit!', 'success');

    <?php endif; ?>

    <?php if ($sukses_hapus) : ?>

        Swal.fire('Sukses', 'Data berhasiil dihapus!', 'success');

    <?php endif; ?>
</script>

<div class="container">
    <br>
    <div class="row">
        <!-- Button trigger modal -->
        <div class="col">
            <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modal-tambah">
                <i class="fa-regular fa-square-plus"></i> Tambah User Admin
            </button>
        </div>
        <div class="col">
            <input type="text" class="form-control" id="search" placeholder="Search"><br>
        </div>
    </div>

    <table class="table table-striped table-hover table-bordered">
        <thead>
            <tr>
                <th>No</th>
                <th>Email</th>
                <th>Nama</th>
                <th>Username</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            <?php
            $no = 1;
            $query = mysqli_query($db, "SELECT * FROM user WHERE is_deleted = '0' ORDER BY id_user");
            if (mysqli_num_rows($query) > 0) {
                while ($data = mysqli_fetch_assoc($query)) { ?>
                    <tr>
                        <td><?= $no++; ?></td>
                        <td style="display: none;"><?= $data['id_user']; ?></td>
                        <td><?= $data['email']; ?></td>
                        <td><?= $data['nama']; ?></td>
                        <td><?= $data['username']; ?></td>
                        <td>
                            <div style="display: flex;" class="gap-2">
                                <button type="button" class="btn btn-warning btn-sm" onclick="edit(this);" data-id="<?= $data['id_user'] ?>"><i class="fa-regular fa-pen-to-square"></i></button>

                                <form method="post" action=''>
                                    <input type="hidden" name="h_id_user" value="<?= $data['id_user']; ?>" />
                                    <button type="submit" name="hapus" class="btn btn-danger btn-sm"><i class="fa-solid fa-trash-can"></i></button>
                                </form>
                            </div>
                        </td>
                    </tr>
                <?php } ?>
            <?php } else { ?>
                <tr>
                    <td colspan="4">
                        <center>Tidak ada data</center>
                    </td>
                </tr>
            <?php } ?>

            <!-- modal tambah -->

            <div class="modal fade" id="modal-tambah" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <form action="" method="POST">
                            <div class="modal-header">
                                <h5 class="modal-title" id="exampleModalLabel">Tambah User Admin</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <div class="mb-3">
                                    <label for="exampleFormControlInput1" class="form-label">Email</label>
                                    <input type="email" name="email" class="form-control" id="exampleFormControlInput1" placeholder="Masukan Email">
                                </div>
                                <div class="mb-3">
                                    <label for="exampleFormControlInput1" class="form-label">Nama</label>
                                    <input type="text" name="nama" class="form-control" id="exampleFormControlInput1" placeholder="Masukan Nama">
                                </div>
                                <div class="mb-3">
                                    <label for="exampleFormControlInput1" class="form-label">Username</label>
                                    <input type="text" name="username" class="form-control" id="exampleFormControlInput1" placeholder="Masukan Nama">
                                </div>
                                <div class="mb-3">
                                    <label for="exampleFormControlInput1" class="form-label">Password</label>
                                    <input type="text" name="password" class="form-control" id="exampleFormControlInput1" placeholder="Masukan Password">
                                </div>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-danger" data-bs-dismiss="modal">Tutup</button>
                                <button type="submit" name="daftar" class="btn btn-success">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <!-- modal edit -->
            <div class="modal fade" id="modal-edit" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <form action="" method="POST">
                            <div class="modal-header">
                                <h5 class="modal-title" id="exampleModalLabel">Tambah User Admin</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <input type="hidden" name="id_user" value="<?= $data['id_user']; ?>">
                                <div class="mb-3">
                                    <label for="exampleFormControlInput1" class="form-label">Email</label>
                                    <input type="email" name="e_email" class="form-control" id="exampleFormControlInput1" placeholder="Masukan Email">
                                </div>
                                <div class="mb-3">
                                    <label for="exampleFormControlInput1" class="form-label">Nama</label>
                                    <input type="text" name="e_nama" class="form-control" id="exampleFormControlInput1" placeholder="Masukan Nama">
                                </div>
                                <div class="mb-3">
                                    <label for="exampleFormControlInput1" class="form-label">Username</label>
                                    <input type="text" name="e_username" class="form-control" id="exampleFormControlInput1" placeholder="Masukan Nama">
                                </div>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-danger" data-bs-dismiss="modal">Tutup</button>
                                <button type="submit" name="edit" class="btn btn-success">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>


        </tbody>
    </table>
</div>